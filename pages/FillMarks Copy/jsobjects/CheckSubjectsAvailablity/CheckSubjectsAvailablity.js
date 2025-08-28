export default {
	myVar1: [],
	myVar2: {},
	myFun1 (data) {
		console.log("optionChange" , data);
		this.myFun2(data);
	},
	async myFun2 (idPassed) {
		console.log(idPassed , "inside async");
		let response = await CheckSubjects.run({id: idPassed})
		console.log(response);
	}
}