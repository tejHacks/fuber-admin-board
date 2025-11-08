export interface User {
  id: string
  name: string
  image: string
}

export interface Trip {
  id: string
  tripId: string
  rider: User
  driver: User
  category: string
  price: number
  status: "ongoing" | "scheduled" | "past" | "cancelled"
  scheduledDate?: string
  completedDate?: string
  cancelledDate?: string
  rating?: number
  carType?: string
  riderEmail?: string
  riderPhone?: string
  tripType?: string
  distance?: string
  timeSpent?: string
  paymentMethod?: string
  mapImage?: string

  // ongoing trip fields
  pickupPoint?: string
  destination1?: string
  destination2?: string
  eta?: string
  distanceRemaining?: string

  //Scheduled trip fields
  pickupTime?: string
  pickupDate?: string
  scheduledNote?: string
  
  // Past trip fields
  driverRating?: string
  driverComment?: string
  riderRating?: string
  riderComment?: string
  
  // Cancelled trip fields
  cancelledBy?: string
  cancelReason?: string

}
