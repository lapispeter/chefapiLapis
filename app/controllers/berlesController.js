import { Op } from 'sequelize'
import Berles from '../models/berles.js'

const BerlesController = {
    async index(req, res) {
        try {
            await BerlesController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const berlesek = await Berles.findAll()
        res.status(200)
        res.json({
            success: true,
            data: berlesek
        })
    },
    async show(req, res) {
        try {
            await BerlesController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const berles = await Berles.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: berles
        })
    },
    async store(req, res) {
        try {
            await BerlesController.tryStore(req, res)
        }catch(error) {
            res.status(400)
            res.json({
                success: false,
                
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        
        //itt irjuk hogy érvényes e 3 napnál nem lehet rövidebb a bérlés nem lehet korábbi
        //mint a holnapi nap

        const {uid, chefId, startDate, endDate, dailyRate} = req.body
        const start = new Date(startDate.split(' ')[0])
        const end = new Date(endDate.split(' ')[0])

       //holnap beállitása

        const holnap = new Date()
        holnap.setHours(0, 0, 0, 0)
        holnap.setDate(holnap.getDate() + 1)

        if(start < holnap) {
            throw new Error('Hiba! A kezdő dátum minimum a holnapi dátum!')
        }
        
        const diffDate = end - start
        const diffDays= Math.ceil(diffDate / (1000 * 60 * 60 * 24))

        //minimum 3 nap

        if(diffDays < 2) {
            throw new Error('Hiba! A bérlés minimum 3 napos!')
        }

        //max 14 nap

        if(diffDays > 14) {
            throw new Error('Hiba! A bérlés maximum 14 nap!')
        }

        //megvizsgaljuk hogy az uj berles meg nem szerepel az eredmenyekben
        //import { Op } from 'sequelize' kell

        const overlap = await Berles.findOne({
            where: {
                chefId: chefId,
                startDate: {
                    [Op.lte]: end
                },
                endDate: {
                    [Op.gte]: start
                }
            }
        })

        if(overlap) {
        return res.status(400).json({
        success: false,
        message: 'A kiválasztott séf ebben az időpontban már foglalt!'
            })
        }


        const berles = await Berles.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: berles
        })
    },

    async update(req, res) {
        try {
            await BerlesController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        const recordNumber = await Berles.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const berles = await Berles.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: berles
        })
    },
    async destroy(req, res) {
        try {
            await BerlesController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const berles = await Berles.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: berles
        })
    }
}

export default BerlesController