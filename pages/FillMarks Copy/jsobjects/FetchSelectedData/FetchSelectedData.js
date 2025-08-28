export default {
	myVar1: [],
	myVar2: {},
	myFun1 () {
		//	write code here
		//	this.myVar1 = [1,2,3]
	},
	async myFun2 () {
		let data = await AllNameAndRollNo.run();
		console.log(data);
		let array = new Array();
		for(let i=0;i<data.length;i++){
			let str = data[i].name + " / ";
			str = str + data[i].roll_no;
			array.push({str , name: data[i].name , id: data[i].id});
		}
		return array;
	}
}