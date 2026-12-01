import unittest

from cafe.domain import WorkGraph, WorkItem, WorkRelation


class DomainTest(unittest.TestCase):
    def test_dependency_gate(self):
        graph = WorkGraph({
            "a": WorkItem("a", "upstream", status="accepted"),
            "b": WorkItem("b", "downstream", relations=[WorkRelation("blocked_by", "a")]),
        })
        self.assertTrue(graph.ready("b"))
        graph.items["a"].status = "running"
        self.assertFalse(graph.ready("b"))


if __name__ == "__main__":
    unittest.main()
