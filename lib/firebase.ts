// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getDatabase, ref, push, set, get, remove, update } from "firebase/database"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const database = getDatabase(app)

// Helper function to handle Firebase errors
const handleFirebaseError = (error: any, operation: string) => {
  console.error(`Firebase ${operation} error:`, error)
  if (error.code === "PERMISSION_DENIED") {
    console.error("Firebase permission denied. Please check your database rules.")
  }
  throw error
}

// Customer operations
export const addCustomer = async (customer: any) => {
  try {
    const customersRef = ref(database, "customers")
    const newCustomerRef = push(customersRef)
    await set(newCustomerRef, { ...customer, id: newCustomerRef.key })
    return newCustomerRef.key
  } catch (error) {
    handleFirebaseError(error, "addCustomer")
  }
}

export const getCustomers = async () => {
  try {
    const customersRef = ref(database, "customers")
    const snapshot = await get(customersRef)
    if (snapshot.exists()) {
      return Object.values(snapshot.val())
    }
    return []
  } catch (error) {
    handleFirebaseError(error, "getCustomers")
    return []
  }
}

export const updateCustomer = async (id: string, customer: any) => {
  try {
    const customerRef = ref(database, `customers/${id}`)
    await update(customerRef, customer)
  } catch (error) {
    handleFirebaseError(error, "updateCustomer")
  }
}

export const deleteCustomer = async (id: string) => {
  try {
    const customerRef = ref(database, `customers/${id}`)
    await remove(customerRef)
  } catch (error) {
    handleFirebaseError(error, "deleteCustomer")
  }
}

// Product operations
export const addProduct = async (product: any) => {
  try {
    const productsRef = ref(database, "products")
    const newProductRef = push(productsRef)
    await set(newProductRef, { ...product, id: newProductRef.key })
    return newProductRef.key
  } catch (error) {
    handleFirebaseError(error, "addProduct")
  }
}

export const getProducts = async () => {
  try {
    const productsRef = ref(database, "products")
    const snapshot = await get(productsRef)
    if (snapshot.exists()) {
      return Object.values(snapshot.val())
    }
    return []
  } catch (error) {
    handleFirebaseError(error, "getProducts")
    return []
  }
}

export const updateProduct = async (id: string, product: any) => {
  try {
    const productRef = ref(database, `products/${id}`)
    await update(productRef, product)
  } catch (error) {
    handleFirebaseError(error, "updateProduct")
  }
}

export const deleteProduct = async (id: string) => {
  try {
    const productRef = ref(database, `products/${id}`)
    await remove(productRef)
  } catch (error) {
    handleFirebaseError(error, "deleteProduct")
  }
}

// Sales operations
export const addSale = async (sale: any) => {
  try {
    const salesRef = ref(database, "sales")
    const newSaleRef = push(salesRef)
    await set(newSaleRef, { ...sale, id: newSaleRef.key })
    return newSaleRef.key
  } catch (error) {
    handleFirebaseError(error, "addSale")
  }
}

export const getSales = async () => {
  try {
    const salesRef = ref(database, "sales")
    const snapshot = await get(salesRef)
    if (snapshot.exists()) {
      return Object.values(snapshot.val())
    }
    return []
  } catch (error) {
    handleFirebaseError(error, "getSales")
    return []
  }
}
