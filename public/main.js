const tbody = document.querySelector('tbody')

document.addEventListener('DOMContentLoaded', async () => {
    const data = await fetch("/api/v1/users")
    const users = await data.json();

    users.forEach(user => {
        tbody.innerHTML += `
        <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td class="text-end">
        <button class= "btn btn-sm btn-warning">edit</button>
        <button class= "btn btn-sm btn-danger delete-user">delete</button>
        </td>
        </tr>
        `
    });

    document.querySelector(".delete-user".forEach(btn =>{
        btn.addEventListener("click", ()=>{

            const confirm = confirm("Are you sure?");

            if(confirm){
                const id = e.target.getAttribue('data-id')
                fetch('/api/v1/users'+id, {
                    method:"DELETE"
                });
                window.location.reload();
            }
        })
    }))
})