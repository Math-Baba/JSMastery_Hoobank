function Button({ styles }) {
  return (
    <button type="button" className={`py-4 px-6 bg-blue-gradient cursor-pointer font-poppins font-medium text-[18px] text-primary outline-none rounded-xl ${styles}`}>
      Get started
    </button>
  )
}

export default Button