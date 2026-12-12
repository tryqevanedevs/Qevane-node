# Worker lifecycle

Read checkpoint, recheck previous hash, read tip, process bounded lagged range via API, persist each successful archive object ID atomically. Run one process per checkpoint. A mismatch stops rather than silently rewriting history. Start and confirmation settings are operator-provided.
