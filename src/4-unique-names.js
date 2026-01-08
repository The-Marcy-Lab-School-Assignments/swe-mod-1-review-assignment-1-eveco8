const uniqueNames = (names) => {

  const result = [];
  const seen = [];

  for (let i = 0; i < names.length; i++) {
    const lowercase = names[i].toLowerCase();

    if (!seen.includes(lowercase)) {
      seen.push(lowercase);
      result.push(names[i]); 
    }
  }

  return result;
}

console.log(uniqueNames(["Maya", "Carlos", "maya", "sarah", "CARLOS"]));
// ["Maya", "Carlos", "sarah"]