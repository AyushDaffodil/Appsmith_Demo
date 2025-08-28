export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 (data) {
		// console.log(data);
		let response = await this.check(data);
		if(response.length > 0){
			let getAllData = await GetAllData.run({id :response[0].student_id});
			let showString = "Respective Subject Are Filled Up  ";
			for(let i=0;i<getAllData.length;i++){
				let str = getAllData[i].subject + "(";
				str = str + getAllData[i].type + ") = ";
				str = str + getAllData[i].marks;
				if(i != getAllData.length-1){
					str += ", ";
				}
				showString += str;
			}
			// showString;
			console.log(showString);
			showAlert(showString , 'warning');
		}
		else{
				await SubmitNewMarks.run(data);
				showAlert("Successfully Submitted" , 'success');
		}
		// console.log("RESPONSE" , response);
	},
	async check(data){
		let result = await CheckSubjectAndMarks.run(data);
		return result;
	}
	
}