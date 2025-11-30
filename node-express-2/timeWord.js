/**
 * Turn a string of 24h time into words.
 * 
 * @param {string} time - Time string in format "HH:MM" (00:00 to 23:59)
 * @returns {string} Time in words
 */
function timeWord(time) {
  const [hours, minutes] = time.split(':').map(Number);
  
  // Special cases for midnight and noon
  if (hours === 0 && minutes === 0) return 'midnight';
  if (hours === 12 && minutes === 0) return 'noon';
  
  // Determine if AM or PM
  const isAM = hours < 12;
  const period = isAM ? 'am' : 'pm';
  
  // Convert hour to 12-hour format
  let hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  
  // Convert hour to words
  const hourWords = numberToWords(hour12);
  
  // Handle minutes
  let minuteWords = '';
  if (minutes === 0) {
    minuteWords = "o'clock";
  } else if (minutes < 10) {
    minuteWords = `oh ${numberToWords(minutes)}`;
  } else if (minutes < 20) {
    minuteWords = numberToWords(minutes);
  } else {
    const tens = Math.floor(minutes / 10);
    const ones = minutes % 10;
    if (ones === 0) {
      minuteWords = numberToWords(minutes);
    } else {
      minuteWords = `${numberToWords(tens * 10)} ${numberToWords(ones)}`;
    }
  }
  
  return `${hourWords} ${minuteWords} ${period}`;
}

/**
 * Convert a number to its word representation
 * @param {number} num - Number to convert (0-59)
 * @returns {string} Number in words
 */
function numberToWords(num) {
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 
                'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 
                'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];
  
  if (num === 0) return 'zero';
  if (num < 20) return ones[num];
  if (num < 100 && num % 10 === 0) return tens[Math.floor(num / 10)];
  if (num < 100) {
    return `${tens[Math.floor(num / 10)]} ${ones[num % 10]}`;
  }
  return '';
}

module.exports = timeWord;
