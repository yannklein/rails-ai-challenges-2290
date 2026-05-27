import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="toggle"
export default class extends Controller {
  static targets = ['sidebar', 'close', 'open']

  connect() {
    // console.log("Hi Juan! Don't sigh please :')")
    // console.log(this.sidebarTarget)
  }

  change(event) {
    event.preventDefault()
    // hide sidebar
    this.sidebarTarget.classList.toggle("d-none") // d-none --> display: none, it hides an HTML element
    // hide open btn
    this.openTarget.classList.toggle("d-none")
    // show close btn
    this.closeTarget.classList.toggle("d-none")
  }
}
