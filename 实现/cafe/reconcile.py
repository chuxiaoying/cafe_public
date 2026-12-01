"""Rebuild local scheduling state from taskboard and codebase checkpoints."""


class Reconciler(object):
    def __init__(self, taskboard, codebase, store):
        self.taskboard = taskboard
        self.codebase = codebase
        self.store = store

    def startup(self):
        """Return normalized work items that should be reconsidered after boot."""
        self.store.requeue_expired()
        changed = self.taskboard.list_changed()
        return [self.reconcile(item) for item in changed]

    def reconcile(self, item):
        target = item.metadata.get("code_target")
        checkpoint = self.codebase.inspect(target) if target else None
        item.metadata["checkpoint"] = checkpoint
        if checkpoint and checkpoint.get("change_request_url"):
            item.status = "awaiting_review"
        return item

