export default class Elevator {
  constructor() {
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.requests = []
    this.riders= []
  }

  dispatch(){
    while(this.requests.length || this.riders.length){
      let target
      if(this.requests.length){
        target = this.requests[0].currentFloor
      } else {
        target = this.riders[0].dropOffFloor
      }

      if(this.currentFloor === target){
        this.hasPickup()
        this.hasDropoff()
        continue
      }

      while(this.currentFloor !== target){
        this.currentFloor < target ? this.moveUp() : this.moveDown()
        this.hasPickup()
        this.hasDropoff()
      }
    }
  }

  goToFloor(person){
    while(this.currentFloor !== person.currentFloor){
      this.currentFloor < person.currentFloor ? this.moveUp() : this.moveDown()
    }
    this.hasPickup()

    while(this.currentFloor !== person.dropOffFloor){
      this.currentFloor < person.dropOffFloor ? this.moveUp() : this.moveDown()
    }
    this.hasDropoff()
  }

  moveUp(){
    this.currentFloor++
    this.floorsTraversed++
    if(this.hasStop()){
      this.stops++
    }    
  }

  moveDown(){
    if(this.currentFloor > 0){      
      this.currentFloor--
      this.floorsTraversed++
      if(this.hasStop()){
        this.stops++
      }
    }
  }

  hasStop(){
    const hasPickup = this.requests.some(person => person.currentFloor === this.currentFloor)
    const hasDropoff = this.riders.some(person => person.dropOffFloor === this.currentFloor)
    return hasPickup || hasDropoff
  }

  hasPickup(){
    const index = this.requests.findIndex(person => person.currentFloor === this.currentFloor)
    if(index !== -1){
      const person = this.requests.splice(index, 1)[0]
      this.riders.push(person)
    }
  }

  hasDropoff(){
    const index = this.riders.findIndex(person => person.dropOffFloor === this.currentFloor)
    if(index !== -1){
      this.riders.splice(index, 1)
    }
  }

  checkReturnToLoby(){
    return this.riders.length === 0 && new Date().getHours() < 12
  }

  returnToLoby(){
    while(this.currentFloor > 0){
      this.moveDown()
    }
  }

  reset(){
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.riders = []
  }
}
