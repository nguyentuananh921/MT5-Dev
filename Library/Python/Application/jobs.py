"""Application-level calculation jobs."""


class Job:
    """One calculation target and its context requirements."""

    def __init__(self, label, source, context, calculate, right=0):
        self.label = label
        self.source = source
        self.context = context
        self.calculate = calculate
        self.right = right
