"""Cafe-owned domain objects; adapters translate external products into these types."""

class WorkRelation:
    def __init__(self, kind, other_id):
        self.kind, self.other_id = kind, other_id


class WorkItem:
    def __init__(self, id, title, instructions="", acceptance="", parent_id=None, status="discovered", priority=0, relations=None, metadata=None):
        self.id, self.title, self.instructions, self.acceptance = id, title, instructions, acceptance
        self.parent_id, self.status, self.priority = parent_id, status, priority
        self.relations, self.metadata = relations or [], metadata or {}


class WorkGraph:
    def __init__(self, items=None):
        self.items = items or {}

    def ready(self, item_id):
        item = self.items[item_id]
        if item.status in ("accepted", "cancelled", "blocked", "running", "awaiting_review"):
            return False
        for relation in item.relations:
            if relation.kind in ("blocked", "blocked_by", "follows"):
                other = self.items.get(relation.other_id)
                if other is None or other.status != "accepted":
                    return False
        return True


class CodeCheckpoint:
    def __init__(self, repository, branch=None, commit_sha=None, change_request_url=None, phase="none"):
        self.repository, self.branch, self.commit_sha = repository, branch, commit_sha
        self.change_request_url, self.phase = change_request_url, phase


class ExecutionAttempt:
    def __init__(self, id, work_item_id, resource_id, status="queued", checkpoint=None):
        self.id, self.work_item_id, self.resource_id = id, work_item_id, resource_id
        self.status, self.checkpoint = status, checkpoint

