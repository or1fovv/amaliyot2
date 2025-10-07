const user = JSON.parse(localStorage.getItem('user'));

document.body.innerHTML = `
    <div>
        <p>Ism: ${user.login}</p>
        <p>Coin: ${user.coin}</p>
        <p>HP: ${user.hp}</p>
        <p>Guruh: ${user.group}</p>
        
    </div>
`