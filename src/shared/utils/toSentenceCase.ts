const toSentenceCase = (name: string) => {
    const clearName = name.trim().toLowerCase()

    return clearName[0].toUpperCase() + clearName.slice(1)
}

export default toSentenceCase