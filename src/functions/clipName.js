const clipName = txt => {
  if (txt == undefined) return '';
  else {
    let arr = txt.split(' ');
    if (arr.length == 1) return arr[0][0];
    else return arr[0][0] + arr[1][0];
  }
};

export default clipName;
