import { Request, Response } from 'express';

interface HttpResponse {
  statusCode: number;
  body: any;
}

interface HttpRequest {
  body?: any;
  params?: any;
  query?: any;
  headers?: any;
  userId?: number;
}

type Controller = (httpRequest: HttpRequest) => Promise<HttpResponse>;

const expressRouteAdapter = (controller: Controller) => {
  return async (req: Request, res: Response) => {
    const httpRequest: HttpRequest = {
      body: req.body,
      params: req.params,
      query: req.query,
      headers: req.headers,
      userId: (req as any).userId,
    };

    try {
      const httpResponse = await controller(httpRequest);
      res.status(httpResponse.statusCode).json(httpResponse);
    } catch (error: any) {
      res.status(500).json({
        statusCode: 500,
        body: { message: error.message || 'Erro interno do servidor' },
      });
    }
  };
};

export { expressRouteAdapter, HttpResponse, HttpRequest, Controller };
