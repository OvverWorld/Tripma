function formatDuration(duration) {
    return duration.replace("P","").replace("T","").replace("D","d ").replace("M","m").replace("H","h ").trim()
}
export default  formatDuration