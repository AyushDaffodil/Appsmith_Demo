export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 (data) {
		console.log(data);
		let response = await this.check(data);
		console.log(response);
		if(response.length>0){
			showAlert("User Already Exist with this Email" , 'warning');
		}
		else{
			 await Save_Student_Data.run(data);
			showAlert("Successfully Saved" , 'success');
		}
	},
	async check(data){
		let result = await CheckUser.run(data);
		return result;
	}
	
}