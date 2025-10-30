import jwt from 'jsonwebtoken';
import User from '../models/User';
import authConfig from '../../config/auth.js';

class SessionController {
  async store(req, res) {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    //Verifica se o email existe
    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado.' });
    }

    //Verifica se a senha não bate
    if (!(await user.checkPassword(password))) {
      return res.status(401).json({ error: 'Senha inválida.' });
    }

    const { id, name } = user;

    return res.json({
      user: {
        id,
        name,
        email,
      },
      token: jwt.sign({ id }, authConfig.secret, {
        expiresIn: authConfig.expiresIn,
      }),
    });
  }
}

export default new SessionController();
