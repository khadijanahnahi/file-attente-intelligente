import json
import os
import urllib.error
import urllib.request
import uuid


BASE_URL = os.environ.get("SMOKE_BASE_URL", "http://localhost:8080").rstrip("/")


class ApiError(RuntimeError):
    def __init__(self, method, path, status, body):
        super().__init__(f"{method} {path}: HTTP {status}: {body}")
        self.status = status


def request(method, path, payload=None, token=None):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        f"{BASE_URL}{path}", data=data, headers=headers, method=method
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        body = error.read().decode("utf-8", errors="replace")
        raise ApiError(method, path, error.code, body) from error


def main():
    services = request("GET", "/api/services")
    service = next(
        (item for item in services if item.get("nom") == "Acte de naissance"),
        None,
    )
    if service is None:
        raise RuntimeError("The seeded 'Acte de naissance' service is missing")
    if service["nbEnAttente"] != 0:
        raise RuntimeError("The service already has waiting tickets; refusing to call another ticket")

    login = request(
        "POST",
        "/api/auth/login",
        {"login": "guichet1", "motDePasse": "guichet123"},
    )
    token = login["jeton"]

    try:
        request("GET", "/api/guichet/en-cours", token=token)
    except ApiError as error:
        if error.status != 404:
            raise
    else:
        raise RuntimeError("Guichet 1 already has a ticket in progress; refusing to change it")

    admin = request(
        "POST",
        "/api/auth/login",
        {"login": "admin", "motDePasse": "admin123"},
    )
    admin_token = admin["jeton"]
    original_hours = {
        "heureOuverture": service["heureOuverture"],
        "heureFermeture": service["heureFermeture"],
    }

    try:
        request(
            "PUT",
            f"/api/config/services/{service['id']}",
            {"heureOuverture": "00:00:00", "heureFermeture": "23:59:59"},
            token=admin_token,
        )
        ticket = request(
            "POST",
            "/api/tickets",
            {
                "serviceId": service["id"],
                "nom": "Docker smoke test",
                "email": f"docker-smoke-{uuid.uuid4().hex}@example.test",
                "langue": "fr",
                "priorite": "NORMALE",
            },
        )

        request("POST", "/api/guichet/ouvrir", token=token)
        called = request("POST", "/api/guichet/appeler", token=token)
        if called.get("id") != ticket["id"] or called.get("etat") != "APPELE":
            raise RuntimeError(f"Unexpected ticket after calling: {called}")

        treated = request("POST", "/api/guichet/traiter", token=token)
        if treated.get("id") != ticket["id"] or treated.get("etat") != "EN_TRAITEMENT":
            raise RuntimeError(f"Unexpected ticket after starting treatment: {treated}")

        finished = request("POST", "/api/guichet/terminer", token=token)
        if finished.get("id") != ticket["id"] or finished.get("etat") != "TERMINE":
            raise RuntimeError(f"Unexpected ticket after completing treatment: {finished}")

        print(f"Ticket {ticket['numero']}: creation, appel, traitement et clôture OK")
    finally:
        request(
            "PUT",
            f"/api/config/services/{service['id']}",
            original_hours,
            token=admin_token,
        )


if __name__ == "__main__":
    main()
