const extractHashtags = (post) => {
let split = post.split(' ')
//console.log(split)
let arr = []
  for ( let i = 0; i < split.length; i++) {
    if (split[i][0] === '#') {
      arr.push(split[i])
    }
  }
return arr
}

console.log(extractHashtags("Love this #coding bootcamp! #javascript #WebDev"));
// ["#coding", "#javascript", "#WebDev"]

console.log(extractHashtags("No hashtags here"));
// []

console.log(extractHashtags("#First word #last-word and #middle123 word"));
// ["#First", "#last-word", "#middle123"]
