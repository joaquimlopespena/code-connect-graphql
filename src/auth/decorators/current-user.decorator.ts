import { createParamDecorator, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { JwtPayload, RequestWithUser } from "../types";
import { GqlExecutionContext } from "@nestjs/graphql";

export const CurrentUser = createParamDecorator((data: unknown, context: ExecutionContext): JwtPayload => {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext<{ req: RequestWithUser }>().req;
    if (!request.user) {
        throw new UnauthorizedException();
    }
    return request.user;
});