function insert_Row() {
    //Write your code here
	let table = document.getElementById("sampleTable")
	let new_row = document.createElement('tr');
	new_row.innerHTML = `
		<td>New Cell1</td> 
		<td>New Cell2</td>
	`
	table.insertBefore(new_row , table.rows[0])
}
