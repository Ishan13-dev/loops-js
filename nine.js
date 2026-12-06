function sanitizeLog(entry, disallowedCharacters) {
  let result = "";

  for (let i = 0; i < entry.length; i++) {
    const char = entry[i];

    // Check if the current character is in the disallowedCharacters array (case-sensitive)
    if (disallowedCharacters.includes(char)) {
      result += "#";
    } else {
      result += char;
    }
  }

  return result;
}

function cleanLogs(logs, disallowedCharacters) {
  let sanitizedCount = 0;
  let informationalCount = 0;

  for (let i = 0; i < logs.length; i++) {
    const entry = logs[i];

    // 1. Check for the fatal marker '$' first and stop immediately if found
    if (entry.includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }

    // 2. Skip sanitization for informational entries starting with '/'
    if (entry.startsWith("/")) {
      informationalCount++;
    } else {
      // 3. Sanitize all other entries
      sanitizeLog(entry, disallowedCharacters);
      sanitizedCount++;
    }
  }

  return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitizedCount}. Informational Entry Count: ${informationalCount}. Finished sanitizing logs.`;
}
