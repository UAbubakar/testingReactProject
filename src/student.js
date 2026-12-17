// A small, pure function: it receives a name and tells us if it is valid.
export function validateStudentName(name) {
  return typeof name === 'string' && name.trim().length >= 2;
}
