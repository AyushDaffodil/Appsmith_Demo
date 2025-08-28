export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 (data) {
		// console.log(data);
		let response = await this.checkFunc(data);
		console.log(response);
		// await SubmitNewMarks.run(data);
		

	},
	async checkFunc(data){
		console.log(data);
		await 
	}
}