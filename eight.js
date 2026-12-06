function lookUpProfile(name, prop) {
  // Look through every contact object in the contacts array one by one
  for (let i = 0; i < contacts.length; i++) {
    
    // Check if the current contact's firstName matches the name we are looking for
    if (contacts[i].firstName === name) {
      
      // If we found the person, check if they actually have the requested property
      // (using bracket notation [prop] because prop is a variable, not a literal key name)
      if (prop in contacts[i]) {
        return contacts[i][prop];
      } else {
        // We found the person, but they don't have that property
        return "No such property";
      }
    }
  }

  // If the loop finishes checking everyone without finding a matching firstName
  return "No such contact";
}
