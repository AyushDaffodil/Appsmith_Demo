export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 (data) {
		console.log(data);
		await UdpateUserData.run(data);
	}
}