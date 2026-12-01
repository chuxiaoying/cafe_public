def choose_resource(resources, task):
    """Return the first eligible resource; policy is intentionally small for v0.1."""
    for resource in resources:
        if resource.get("enabled") and resource.get("id") == "codex2-terra-low":
            return resource
    return None
