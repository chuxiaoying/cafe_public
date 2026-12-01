import os
import tempfile
import unittest

from cafe.db import Store


class StoreTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.NamedTemporaryFile(delete=False)
        self.tmp.close()
        self.store = Store(self.tmp.name)
        self.store.init()

    def tearDown(self):
        os.unlink(self.tmp.name)

    def test_task_claim_heartbeat_complete_review(self):
        task = self.store.create_task({"title": "demo", "instructions": "do it", "acceptance": "done"})
        attempt = self.store.claim(task["id"], "worker-a", "codex2-terra-low")
        self.assertIsNotNone(attempt)
        self.assertIsNone(self.store.claim(task["id"], "worker-b", "codex2-terra-low"))
        self.assertEqual(self.store.heartbeat(task["id"], attempt["id"], "worker-a")["status"], "running")
        completed = self.store.complete(task["id"], attempt["id"], "worker-a", "awaiting_review", {"ok": True})
        self.assertEqual(completed["status"], "awaiting_review")
        accepted = self.store.review(task["id"], True, "验收通过")
        self.assertEqual(accepted["status"], "accepted")
        self.assertGreaterEqual(len(accepted["events"]), 4)


if __name__ == "__main__":
    unittest.main()
