"""Read-only inventory snapshots. Raw provider data is not a normalized policy model."""
import argparse
import json
import subprocess
from pathlib import Path
import shutil

COMMANDS = {
    "aws": ["aws", "iam", "get-account-authorization-details", "--output", "json"],
    "azure": ["az", "role", "assignment", "list", "--all", "--output", "json"],
    "gcp": ["gcloud", "projects", "get-iam-policy", "{project}", "--format=json"],
}
def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("provider", choices=COMMANDS)
    parser.add_argument("--project")
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    if args.provider == "gcp" and not args.project:
        parser.error("--project is required for GCP")
    command = [args.project if x == "{project}" else x for x in COMMANDS[args.provider]]
    if shutil.which(command[0]) is None:
        parser.error(f"Install and authenticate {command[0]} first")
    result = subprocess.run(command, capture_output=True, text=True, check=True, timeout=120)
    data = json.loads(result.stdout)
    with args.output.open("x", encoding="utf-8") as handle:
        json.dump(data, handle, indent=2)
    print("Snapshot saved locally; cloud data may contain sensitive identifiers.")
if __name__ == "__main__":
    main()
