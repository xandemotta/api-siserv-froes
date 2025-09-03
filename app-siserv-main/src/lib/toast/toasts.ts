import { showMessage } from 'react-native-flash-message'

export function showErrorMessage(message: string, description?: string) {
    showMessage({
        message,
        description,
        type: 'danger',
        duration: 5000,
    })
}

export function showInfoMessage(message: string, description?: string) {
    showMessage({
        message,
        description,
        type: 'info',
        duration: 3000,
    })
}

export function showWarningMessage(message: string, description?: string) {
    showMessage({
        message,
        description,
        type: 'warning',
        duration: 6500,
    })
}

export function showSuccessMessage(message: string, description?: string) {
    showMessage({
        message,
        description,
        type: 'success',
        duration: 2000,
    })
}
