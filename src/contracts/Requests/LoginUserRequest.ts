export type LoginUserRequest = {
    email: string;
    userName: string;
    password: string;
    device: string;
};

export type LoginUserResponse = {
    accessToken: string;
};
