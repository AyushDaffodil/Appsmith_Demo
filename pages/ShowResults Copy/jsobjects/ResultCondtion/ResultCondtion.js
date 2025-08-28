export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 (data) {
		// console.log(data);
		let overallData = await FindOverAllMarks.run({value: data.value}); 
		if(overallData.length<3){
			return {Response : "No result"};	
		}
		let physics = {};
		let chemistry = {};
		let math = {};
		let resultSend = {};
		// for(let i=0;i<overallData.length;i++){
			// if(overallData[i].sum <33){
				// resultSend.push({inSubjectResult : 'Fail' , indSubject: overallData[i].subject , indMarks: overallData[i].sum});
			// }
			// else{
				// resultSend.push({inSubjectResult : 'Pass' , indSubject: overallData[i].subject , indMarks: overallData[i].sum});
			// }
		// }
		// console.log(overallData);
		let summation = 0;
		for(let i=0;i<overallData.length;i++){
			let str = overallData[i].subject;
			let inSubjectResult = "pass";
			if(overallData[i].sum < 33){
					inSubjectResult = 'Fail';
			}
			summation += overallData[i].sum;
			resultSend[str] = {inSubjectResult, indMarks: overallData[i].sum};
		}
		resultSend.name = overallData[0].name;
		resultSend.roll_no = overallData[0].roll_no;
		let percentage = summation/3;
		percentage = percentage.toFixed(2);
		resultSend.percentage = percentage;
		resultSend.summation = summation;
		console.log(resultSend);
		return resultSend;
	}
}