const delay = time =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve(null)
    }, time)
  })

export default delay
