function toIsoString(value) {
  if (!value) {
    return value;
  }

  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function serializeUser(row) {
  return {
    id: row.id,
    email: row.email,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function serializeTodo(row) {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    isCompleted: row.is_completed,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

module.exports = {
  serializeUser,
  serializeTodo,
};
