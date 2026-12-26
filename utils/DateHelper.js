const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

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
