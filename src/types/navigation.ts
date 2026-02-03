import { StackNavigationProp } from '@react-navigation/stack'
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs'
import { RouteProp } from '@react-navigation/native'

// Root Stack Navigator
export type RootStackParamList = {
  Home: undefined
  EventDetail: { eventId: string }
  Checkout: { eventId: string; quantity: number }
  TicketDetail: { ticketId: string }
  Profile: undefined
  Login: undefined
  Register: undefined
}

// Tab Navigator
export type TabParamList = {
  EventsList: undefined
  MyTickets: undefined
  Profile: undefined
}

// Navigation Props
export type RootStackNavigationProp = StackNavigationProp<RootStackParamList>
export type TabNavigationProp = BottomTabNavigationProp<TabParamList>

// Route Props
export type EventDetailRouteProp = RouteProp<RootStackParamList, 'EventDetail'>
export type CheckoutRouteProp = RouteProp<RootStackParamList, 'Checkout'>
export type TicketDetailRouteProp = RouteProp<RootStackParamList, 'TicketDetail'>
