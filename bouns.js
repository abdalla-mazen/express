
/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
   let letters = "";
  // letter
  for (let i = 0; i < Math.min(...strs.map((str) => str.length)); i++) {
    // Word
    for (let j = 1; j < strs.length; j++) {
      let reference = strs[0][i];
      let elements = strs[j][i];
      if (elements !== reference) {
        return letters ;
      }
      } 
        letters += strs[0][i];
      
  }
  return letters ;
};
