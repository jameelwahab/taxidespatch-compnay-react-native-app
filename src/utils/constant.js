// export const googleApiKey = "AIzaSyCJG3tp-0y5oyqQfbarGQlW1GCVW6nM3Sw"
// export const googleApiKey = "AIzaSyCtUHsoi68e2BxUaObGg7fcNAX5IuRHR4E"

export const statusColors = {
  cancelled: {
    bg: '#DE4841',
    text: '#FFFFFF',
  },
  pending: {
    bg: '#EBBD46',
    text: '#FFFFFF',
  },
  live: {
    // bg: "#EBBD46",
    bg: '#A8D14B',
    text: '#FFFFFF',
  },
  completed: {
    bg: '#3B864B',
    text: '#FFFFFF',
  },
  assigned: {
    bg: '#428EDA',
    text: '#FFFFFF',
  },
  waiting: {
    bg: '#FF5C00',
    text: '#FFFFFF',
  },
  passenger_not_available: {
    bg: '#DE4841',
    text: '#FFFFFF',
  },
};

export const status = {
  completed: 'Finished',
  heading_toward_pickup: 'Heading to Pickup the passenger',
  heading_toward_dropoff: 'Heading to Drop the passenger at destination',
  picked: 'Picked up the passengers',
  live: 'Start the job',
  dropped: 'Dropped passengers at destination',
  reached_pickup: 'Reached at Pickup address',
  reached_dropoff: 'Arrived on Dropoff address',
};
