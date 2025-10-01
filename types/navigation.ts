/**
 * Defines the routes of the app, no params/props passed to routes for now.
 */
export type RootStackParamList = {
    Home : undefined;
    Api : undefined;
};

/**
 * Module augmentation to make the navigation types globally available
 */
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}