import './index.less'

function index() {
    return(
        <div className='less'>
            <form>
                <h1 className='sass-form-title'>Registration Form</h1>
                <input type="text" placeholder='Username' className='sass-form-input' required />
                <input type="email" placeholder='Email' className='sass-form-input' required />
                <input type="password" placeholder='Password' className='sass-form-input' required />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default index;