const maskEmail = (email) => {
   let trimmed = email.trim()
   let index = trimmed.indexOf('@') 
   let sliced = trimmed.slice(index)

   if(index <= 2) {
    return email
   } else {
  return trimmed[0] + '***' + sliced
   }    
}



console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)
