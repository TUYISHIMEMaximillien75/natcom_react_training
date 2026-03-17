function Login (){

    return(
    <>
    
    <div className="login">
        <h1>Log in here</h1>
        <form action="">
            <div className="form-group">
                <label htmlFor="">Username</label>
                <input type="text" />
            </div>
            <div className="form-group">
                <label htmlFor="">Password</label>
                <input type="password" />
            </div>
            <button>Log in</button>
        </form>
    </div>
    </>
    )
}

export default Login