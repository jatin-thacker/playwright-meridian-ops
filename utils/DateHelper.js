const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

/**
 * Splits a date into the parts the date picker needs.
 * @param {string} date - date as YYYY-MM-DD
 * @returns {{year: string, month: string, date: string}} month is the full name, e.g. 'December'; date keeps any leading zero
 */
function toPickerDate(date){
  date = date.split("-");
  let output = {
  year: date[0],
  month: months[Number(date[1]-1)],
  date: date[2],  
    }  
    return output;
};

export {toPickerDate};
