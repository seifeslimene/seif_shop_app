import Link from 'next/link';

const canceled = () => {

    return (
        <div className='cancel'>
            <h2>Payment Canceled!</h2>
            <Link href="/">
                <button className='btn' type="button" width="300px">
                    Continue Shopping
                </button>
            </Link>
        </div>
    )
}

export default canceled
