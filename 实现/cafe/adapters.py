"""Ports for taskboard and codebase integrations.

Concrete Vikunja/Forgejo clients belong in adapter modules and must not leak
product-specific objects into the scheduler.
"""


class TaskboardAdapter(object):
    def list_changed(self, updated_since=None):
        raise NotImplementedError

    def get_work_graph(self, work_item_id):
        raise NotImplementedError

    def write_checkpoint(self, work_item_id, checkpoint):
        raise NotImplementedError

    def write_comment(self, work_item_id, comment):
        raise NotImplementedError


class CodebaseAdapter(object):
    def inspect(self, code_target):
        raise NotImplementedError

    def create_branch(self, code_target, branch):
        raise NotImplementedError

    def push_commit(self, workspace, branch, message):
        raise NotImplementedError

    def create_change_request(self, branch, base_ref, title, body):
        raise NotImplementedError


class AdapterError(RuntimeError):
    pass
