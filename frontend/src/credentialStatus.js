export const REQUIRED_CREDENTIALS = [
  "Certification of Live Birth",
  "Form 138",
  "Form 137",
  "Good Moral",
];

export const normName = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// uploadedNames: the document names a student has on file
export function getCompletion(uploadedNames = []) {
  // unique documents on file (the same document saved twice counts once)
  const uploaded = [
    ...new Map(
      uploadedNames.filter(Boolean).map((n) => [normName(n), n])
    ).values(),
  ];

  const haveKeys = new Set(uploaded.map(normName));
  const requiredKeys = new Set(REQUIRED_CREDENTIALS.map(normName));

  // default 4 that are not on file yet
  const missing = REQUIRED_CREDENTIALS.filter((n) => !haveKeys.has(normName(n)));

  // anything on file that is not one of the default 4 (TOR, etc.)
  const extras = uploaded.filter((n) => !requiredKeys.has(normName(n)));

  const total = REQUIRED_CREDENTIALS.length + extras.length;

  return {
    complete: missing.length === 0,
    missing,
    extras,
    done: total - missing.length,
    total,
  };
}