import express from 'express';
import {pool} from '../database.js';
import cors from 'cors';

const router = express.Router();

router.post('/login', async(req,res) =>{
    const {email, password} = req.body;

    try{
        const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email])

        if(users.length === 0){
            res.status(401).json({erro: "E-mail ou senha incorretos."})
        }

        const user = users[0]


        res.status(200).json({
            message: "Login realizada com sucesso!",
            user:{
                id: user.id,
                name: user.name,
                email: user.emai,
                phone: user.phone
            }
        })
    } catch (e){
        res.status(500).json({ erro: "Falha ao processar login."})
    }
})

router.post('/register', async (req, res) => {
    const { name, email, phone, password } = req.body;

    if(!email || !name || !phone || !password){
        return res.status(404).json({erro: "Todos os dados precisam ser preenchidos."})
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)', 
            [name, email, phone, password]
        );

        
        res.status(201).json({
            id: Number(result.insertId), 
            name, 
            email, 
            phone
        });
    } catch (e) {
        if(e.code === 'ER_DUP_ENTRY'){
            res.status(409).json({ erro: "Este e-mail já está vinculado a uma conta."})
        }
        console.error("Erro detalhado do banco:", e);
        res.status(500).json({ erro: "Falha ao criar usuário." });
    }
});

router.get('/', async(req,res) =>{
    try{
        const [rows] = await pool.query("SELECT * FROM users");
        
        res.status(200).json(rows);
    }catch(e){
        res.status(500).json({erro:"Falha ao listar usuários."});
    }
});

router.get('/:id', async(req, res) =>{
    try{
        const user = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id])

        if(user.length === 0){
            res.status(409).json({ erro:"Usuário não encontrado."})
        }
        res.status(200).json(user)
    }catch (e){
        res.status(500).json({erro: "Erro ao encontrar usuário."})
    }
})

router.put('/:id', async(req,res) =>{
    const {name, email, phone} = req.body;

    try{
        const [result] = await pool.query('UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?', [name,email,phone, req.params.id]);

        if(result.affectedRows === 0){
            res.status(404).json({erro: "Usuário não encontrado."})
        } 
        res.json("Iformações atualizadas com sucesso!")
    }catch (e){
        res.status(500).json("Falha ao alterar informações de usuário.")
    }
});

router.put('/new_password/:id', async(req,res) =>{
    const {password} = req.body;

    try{
        const [result] = await pool.query('UPDATE users SET password = ? WHERE id = ?', [password, req.params.id]);

        if(result.affectedRows === 0){
            res.status(404).json({erro: "Usuário não encontrado."})
        } 
        res.json("Senha atualizada com sucesso!")
    }catch (e){
        res.status(500).json("Falha ao alterar senha de usuário.")
    }
});

router.delete('/:id', async(req, res) => {
    try{
        const [result] = await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);

        if(result.affectedRows === 0){
            res.status(404).json({erro: "Este usuário não existe."})
        }

        res.json('Usuário excluído com sucesso!')
    } catch (e){
        res.status(500).json({erro: "Falha ao encontrar ao excluir o usuário."})
    }
})


export default router;


