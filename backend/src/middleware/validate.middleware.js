const validate = (schema) => {

    return (req, res, next) => {

        const result = schema.safeParse({

            body: req.body,
            params: req.params,
            query: req.query

        });

        if (!result.success) {

            return res.status(400).json({

                success: false,

                message: "Validation Failed",

                errors: result.error.flatten().fieldErrors

            });

        }

        if (result.data.body) {
            req.body = result.data.body;
        }

        if (result.data.params) {
            req.params = result.data.params;
        }

        // DON'T assign req.query in Express 5

        next();

    };

};

export default validate;