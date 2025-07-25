export enum ETheme {
    light = 'light',
    dark = 'dark',
}

export enum EApiResStatus {
    info = 'info',
    success = 'success',
    warning = 'warning',
    error = 'error',
}

export interface IApiRes {
    id: string
    status: EApiResStatus
    message: string
}

export interface ISettingsState {
    theme: ETheme,
    apiRes: IApiRes[],
}
