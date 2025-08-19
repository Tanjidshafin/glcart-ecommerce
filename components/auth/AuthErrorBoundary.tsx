"use client"
import { Component, type ReactNode } from "react"
import { Crown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class AuthErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error("Auth Error:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      const isFirebaseConfigError = this.state.error?.message?.includes("Firebase environment variables")

      return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                <Crown className="w-6 h-6 text-gray-900" />
              </div>
            </div>

            {/* Error Message */}
            <div className="bg-gray-800 rounded-lg p-6 text-center">
              <h2 className="text-lg font-semibold text-white mb-4">Configuration Error</h2>

              {isFirebaseConfigError ? (
                <div className="space-y-4">
                  <p className="text-gray-400 text-sm">
                    Firebase environment variables are missing. Please add the following variables to your Project
                    Settings:
                  </p>
                  <div className="bg-gray-700 rounded p-3 text-left">
                    <code className="text-xs text-gray-300">
                      NEXT_PUBLIC_FIREBASE_API_KEY
                      <br />
                      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
                      <br />
                      NEXT_PUBLIC_FIREBASE_PROJECT_ID
                      <br />
                      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
                      <br />
                      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
                      <br />
                      NEXT_PUBLIC_FIREBASE_APP_ID
                    </code>
                  </div>
                  <p className="text-gray-400 text-xs">You can find these values in your Firebase project console.</p>
                </div>
              ) : (
                <p className="text-gray-400 text-sm mb-4">Something went wrong with the authentication system.</p>
              )}

              <Button
                onClick={() => window.location.reload()}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-colors mt-4"
              >
                Reload Page
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
