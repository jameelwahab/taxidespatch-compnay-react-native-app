const numFormatter = (num, unit = 1, curr = false) => {
	num = Number(num)
	if (num >= 1000000000) {
		let n = (num / 1000000000)
		if (!(n % 1 == 0)) {
			n = n.toFixed(unit);
		}
		return (curr ? "£." : "") + n + 'B'; // convert to K for number from > 1000 < 1 million
	} else if (num >= 1000000) {
		let n = (num / 1000000)
		if (!(n % 1 == 0)) {
			n = n.toFixed(unit);
		}
		return (curr ? "£." : "") + n + 'M'; // convert to K for number from > 1000 < 1 million
	} else if (num > 999 && num < 1000000) {
		let n = (num / 1000)
		if (!(n % 1 == 0)) {
			n = n.toFixed(unit);
		}
		return (curr ? "£." : "") + n + 'K'; // convert to K for number from > 1000 < 1 million
	} else {
		let n = num;
		if (!(n % 1 == 0)) {
			n = n.toFixed(unit);
		}
		return curr ? "£." + num : num // if value < 1000, nothing to do
	}

}

export default numFormatter
