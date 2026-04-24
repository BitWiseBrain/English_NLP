import json
import logging
from datetime import datetime
from typing import Any, List, Dict

logger = logging.getLogger(__name__)

class ReportBuilder:
    def __init__(self, simulation_id: str):
        self.simulation_id = simulation_id
        self.start_time = datetime.now()
        self.timeline: List[Dict[str, Any]] = []
        self.summary = {
            "total_steps": 0,
            "total_reward": 0.0,
            "outcome": "In progress",
            "threat_actor": "Unknown",
            "victory_reason": "N/A"
        }
        self.evidence_logs: List[str] = []

    def log_step(self, step: int, action: Dict[str, Any], state_change: Dict[str, Any], reward: float, reasoning: str = ""):
        """
        Logs a single step of the simulation.
        """
        entry = {
            "step": step,
            "timestamp": datetime.now().isoformat(),
            "action": action,
            "state_change": state_change,
            "reward": reward,
            "reasoning": reasoning
        }
        self.timeline.append(entry)
        self.summary["total_steps"] += 1
        self.summary["total_reward"] += reward

    def add_evidence(self, log_msg: str):
        """
        Adds a raw evidence log message.
        """
        self.evidence_logs.append(log_msg)

    def finalize(self, outcome: str, victory_reason: str):
        """
        Finalizes the report with the outcome and reasoning.
        """
        self.summary["outcome"] = outcome
        self.summary["victory_reason"] = victory_reason
        self.summary["end_time"] = datetime.now().isoformat()

    def build_json(self) -> str:
        """
        Returns the full report as a JSON string.
        """
        report = {
            "simulation_id": self.simulation_id,
            "metadata": {
                "start_time": self.start_time.isoformat(),
                "report_generated_at": datetime.now().isoformat()
            },
            "summary": self.summary,
            "timeline": self.timeline,
            "evidence": self.evidence_logs
        }
        return json.dumps(report, indent=2)

    def save_to_file(self, path: str):
        """
        Saves the JSON report to the specified path.
        """
        with open(path, 'w') as f:
            f.write(self.build_json())
